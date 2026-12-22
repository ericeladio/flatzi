import { buildCourse, link, task, type CourseSeed } from './helpers'

const MINIKUBE_START = 'https://minikube.sigs.k8s.io/docs/start/'
const HELLO_MINIKUBE = 'https://kubernetes.io/docs/tutorials/hello-minikube/'
const KUBECTL_INSTALL = 'https://kubernetes.io/docs/tasks/tools/'
const KUBECTL_REFERENCE = 'https://kubernetes.io/docs/reference/kubectl/quick-reference/'

const helloMinikubeSeed: CourseSeed = {
  id: 'hello-minikube',
  title: 'Hello Minikube',
  provider: 'Kubernetes',
  sourceUrl: HELLO_MINIKUBE,
  level: 'Beginner',
  accent: 'cyan',
  summary:
    'Run a sample app on a local Kubernetes cluster with Minikube. Seven checks follow the official tutorial: start and inspect the cluster, open the Dashboard, deploy and expose hello-node, enable addons, then clean up.',
  tags: ['Minikube', 'kubectl', 'Deployment', 'Service', 'Addons'],
  weeks: [
    {
      label: 'Tutorial',
      title: 'Run a sample app on Minikube',
      theme: 'One official tutorial, from cluster start to cleanup.',
      goal: 'Start Minikube, deploy and expose hello-node, inspect addons, then clean up the cluster.',
      days: [
        {
          skill: 'Tutorial',
          title: 'Run a sample app on Minikube',
          summary:
            'Follow the official Hello Minikube tutorial from cluster start to cleanup, one check per section.',
          tasks: [
            task(
              'Create a minikube cluster',
              30,
              'Install kubectl and Minikube, then run `minikube start` to create a single-node cluster that acts as both control plane and worker.',
              [
                link(
                  'Create a minikube cluster',
                  `${HELLO_MINIKUBE}#create-a-minikube-cluster`,
                  'tutorial',
                ),
                link('Minikube start guide', MINIKUBE_START, 'docs'),
                link('Install kubectl', KUBECTL_INSTALL, 'docs'),
              ],
              'Follow only Step 1 (Installation) on the Minikube start page; the tutorial covers the rest.',
            ),
            task(
              'Check the status of the minikube cluster',
              20,
              'Run `minikube status` and confirm the control plane, kubelet and apiserver are Running and kubeconfig is Configured.',
              [
                link(
                  'Check the status of the minikube cluster',
                  `${HELLO_MINIKUBE}#check-the-status-of-the-minikube-cluster`,
                  'tutorial',
                ),
              ],
            ),
            task(
              'Open the Dashboard',
              20,
              'In a new terminal, run `minikube dashboard` to open the Kubernetes Dashboard in your browser, or `minikube dashboard --url` to copy its URL.',
              [
                link('Open the Dashboard', `${HELLO_MINIKUBE}#open-the-dashboard`, 'tutorial'),
                link('kubectl quick reference', KUBECTL_REFERENCE, 'docs'),
              ],
              'Leave the dashboard command running while you use the Dashboard. Press Ctrl+C to stop the proxy.',
            ),
            task(
              'Create a Deployment',
              30,
              'Create the hello-node Deployment from the agnhost test image, then inspect it with `kubectl get deployments`, `kubectl get pods`, `kubectl get events`, `kubectl config view` and `kubectl logs <pod-name>`.',
              [
                link('Create a Deployment', `${HELLO_MINIKUBE}#create-a-deployment`, 'tutorial'),
                link('kubectl quick reference', KUBECTL_REFERENCE, 'docs'),
              ],
              'Replace `<pod-name>` with the pod name printed by `kubectl get pods`.',
            ),
            task(
              'Create a Service',
              30,
              'Expose the Deployment with a LoadBalancer Service on port 8080, inspect it with `kubectl get services`, then run `minikube service hello-node` to open the app.',
              [
                link('Create a Service', `${HELLO_MINIKUBE}#create-a-service`, 'tutorial'),
                link('Service concept', 'https://kubernetes.io/docs/concepts/services-networking/service/', 'docs'),
              ],
              'The agnhost `/shell` endpoint is for debugging only. Do not expose it on an internet-facing cluster.',
            ),
            task(
              'Enable addons',
              20,
              'List Minikube addons, enable `metrics-server`, inspect its Pod and Service in `kube-system`, read `kubectl top pods`, then disable the addon.',
              [
                link('Enable addons', `${HELLO_MINIKUBE}#enable-addons`, 'tutorial'),
                link('kubectl quick reference', KUBECTL_REFERENCE, 'docs'),
              ],
              'If `kubectl top pods` reports that the Metrics API is not available, wait a moment and try again.',
            ),
            task(
              'Clean up',
              30,
              'Delete the hello-node Service and Deployment, then stop Minikube with `minikube stop`. Run `minikube delete` only if you no longer need the cluster.',
              [
                link('Clean up', `${HELLO_MINIKUBE}#clean-up`, 'tutorial'),
                link('kubectl quick reference', KUBECTL_REFERENCE, 'docs'),
              ],
            ),
          ],
        },
      ],
    },
  ],
}

export const helloMinikube = buildCourse(helloMinikubeSeed)
